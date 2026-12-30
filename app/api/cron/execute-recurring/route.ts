import { NextResponse } from "next/server"
import { getUsers } from "@/lib/data/storage"
import {
  getSubscriptions,
  updateSubscription,
  getSIPs,
  updateSIP,
  saveTransaction,
  getBankAccountById,
  updateBankAccount
} from "@/lib/data/storage"
import { addDays, addWeeks, addMonths, addYears } from "date-fns"
import { v4 as uuidv4 } from "uuid"

function calculateNextExecutionDate(
  currentDate: string,
  frequency: "daily" | "weekly" | "monthly" | "yearly"
): string {
  const current = new Date(currentDate)
  let nextDate: Date

  switch (frequency) {
    case "daily":
      nextDate = addDays(current, 1)
      break
    case "weekly":
      nextDate = addWeeks(current, 1)
      break
    case "monthly":
      nextDate = addMonths(current, 1)
      break
    case "yearly":
      nextDate = addYears(current, 1)
      break
  }

  return nextDate.toISOString().split("T")[0]
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization")
    const cronSecret = process.env.CRON_SECRET

    // Without a secret the daily job still runs, but anyone can trigger it.
    // Set CRON_SECRET in Vercel to close this.
    if (!cronSecret) console.warn("CRON_SECRET is not set, so this job is not protected.")
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const users = await getUsers()
    const today = new Date().toISOString().split("T")[0]

    let totalSubscriptionsExecuted = 0
    let totalSIPsExecuted = 0
    const errors: any[] = []

    // Process each user
    for (const user of users) {
      try {
        // Execute Subscriptions
        const subscriptions = await getSubscriptions(user.id)

        for (const subscription of subscriptions) {
          if (!subscription.isActive) continue
          if (subscription.nextExecutionDate > today) continue
          if (subscription.endDate && subscription.endDate < today) {
            await updateSubscription(user.id, subscription.id, { isActive: false })
            continue
          }

          try {
            const bankAccount = await getBankAccountById(user.id, subscription.bankAccountId)
            if (!bankAccount) continue

            const newBalance = bankAccount.balance - subscription.amount

            // Create transaction
            const transaction = {
              id: uuidv4(),
              type: "expense" as const,
              amount: subscription.amount,
              category: subscription.category,
              date: today,
              time: new Date().toTimeString().slice(0, 5),
              description: `${subscription.name} - Subscription payment`,
              bankAccountId: subscription.bankAccountId,
              accountBalanceAfter: newBalance,
              userId: user.id,
              createdAt: new Date().toISOString(),
            }

            await saveTransaction(user.id, transaction)
            await updateBankAccount(user.id, subscription.bankAccountId, {
              balance: newBalance
            })

            const nextExecutionDate = calculateNextExecutionDate(
              subscription.nextExecutionDate,
              subscription.frequency
            )

            await updateSubscription(user.id, subscription.id, {
              lastExecuted: today,
              nextExecutionDate,
            })

            totalSubscriptionsExecuted++
          } catch (error: any) {
            errors.push({
              type: "subscription",
              id: subscription.id,
              userId: user.id,
              error: error.message
            })
          }
        }

        // Execute SIPs
        const sips = await getSIPs(user.id)

        for (const sip of sips) {
          if (!sip.isActive) continue
          if (sip.nextExecutionDate > today) continue
          if (sip.endDate && sip.endDate < today) {
            await updateSIP(user.id, sip.id, { isActive: false })
            continue
          }

          try {
            const bankAccount = await getBankAccountById(user.id, sip.bankAccountId)
            if (!bankAccount) continue

            const newBalance = bankAccount.balance - sip.amount

            // Create transaction
            const transaction = {
              id: uuidv4(),
              type: "expense" as const,
              amount: sip.amount,
              category: "SIP",
              date: today,
              time: new Date().toTimeString().slice(0, 5),
              description: `${sip.name} - SIP Investment`,
              bankAccountId: sip.bankAccountId,
              accountBalanceAfter: newBalance,
              userId: user.id,
              createdAt: new Date().toISOString(),
            }

            await saveTransaction(user.id, transaction)
            await updateBankAccount(user.id, sip.bankAccountId, {
              balance: newBalance
            })

            const nextExecutionDate = calculateNextExecutionDate(
              sip.nextExecutionDate,
              sip.frequency
            )

            await updateSIP(user.id, sip.id, {
              lastExecuted: today,
              nextExecutionDate,
            })

            totalSIPsExecuted++
          } catch (error: any) {
            errors.push({
              type: "sip",
              id: sip.id,
              userId: user.id,
              error: error.message
            })
          }
        }
      } catch (error: any) {
        errors.push({
          type: "user",
          userId: user.id,
          error: error.message
        })
      }
    }

    if (errors.length > 0) console.error("Recurring job failures", errors)

    return NextResponse.json({
      success: true,
      executedAt: new Date().toISOString(),
      subscriptionsExecuted: totalSubscriptionsExecuted,
      sipsExecuted: totalSIPsExecuted,
      failures: errors.length,
    })
  } catch (error: any) {
    console.error("Recurring job failed", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

// Vercel Cron calls the authenticated GET handler.
export async function GET(request: Request) {
  return POST(request)
}
