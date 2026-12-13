# ServeHub Demo — Client Walkthrough

**Live demo:** https://serve-hub-wine.vercel.app/

**Time needed:** About 10 minutes for the full journey.

**What you need:** A modern browser (Chrome, Edge, Safari, or Firefox) on a laptop or phone. No installation, account, or password is required.

---

## What this demo is

ServeHub is a working front-end demonstration of a home-services marketplace. You can explore services, request a booking, accept it as a provider, run a simulated checkout, complete the job, leave a review, and manage the marketplace as an administrator.

Everything is **synthetic sample data** stored in your browser:

- No real accounts, passwords, or sign-in.
- No real payments, refunds, or bank details.
- No emails or push notifications are sent.
- Records stay in this browser only. A different browser or device starts from the original sample data.

Please do not enter real personal, financial, or confidential information.

---

## The recommended demo journey

Follow these steps in order to see the full customer → provider → administrator flow. Keep the same browser window open throughout — switching roles changes the workspace, not the saved data.

### 1. Enter as a customer

1. Open https://serve-hub-wine.vercel.app/demo
2. In the **Customer** card, click **Maya Okafor**.
3. You will land in the customer workspace. A short guided tour opens automatically. Use **Next step** to follow it, or skip it.

### 2. Explore a service and submit a booking request

1. Open **Explore services** (or go to https://serve-hub-wine.vercel.app/explore).
2. Search or filter by category, then open a service such as **Electrical safety inspection**.
3. On the service page, choose a date (today or a future date), add an optional note, and submit the request.
4. You should see a confirmation such as **Request submitted**. The booking appears under **My bookings** with a reference like `SH-2026-XXXX`.

No payment is taken at this stage.

### 3. Switch to the provider and accept the request

1. In the workspace sidebar, click **Exit demo role**. On a phone, use the exit icon at the top.
2. On the demo entry page, click **Ada Nwosu** in the **Service provider** card.
3. Open **Requests**.
4. Find the booking using the reference from step 2 and click **Accept request**.

The booking status changes to **accepted**.

### 4. Switch back to the customer and run the simulated checkout

1. Click **Exit demo role**.
2. Enter again as **Maya Okafor** (Customer).
3. Open **My bookings** and find the same booking.
4. Click **Begin simulated checkout**.
5. Click **Simulate successful payment**.

You can also try **Simulate failed payment** to show the unsuccessful path. For the main journey, choose the successful payment.

### 5. Switch to the provider and complete the service

1. Click **Exit demo role**.
2. Enter as **Ada Nwosu** (Service provider).
3. Open **Requests** and find the booking.
4. Click **Mark in progress**.
5. Click **Mark completed**.

### 6. Switch back to the customer and submit a review

1. Click **Exit demo role**.
2. Enter as **Maya Okafor** (Customer).
3. Open **My bookings** and find the completed booking.
4. Choose a rating, add an optional note, and click **Submit review**.
5. Open **Transactions** to see the simulated payment record.
6. Open **Notifications** to see the booking and payment activity.

### 7. Open the administrator workspace

1. Click **Exit demo role**.
2. Click **ServeHub Demo Admin** in the **Administrator** card.
3. Explore:
   - **Overview** — marketplace totals and charts.
   - **Providers** — set a synthetic provider to pending, approved, or rejected.
   - **Bookings** — search and filter every booking, and cancel where the demo allows.
   - **Categories** — view the service categories used across discovery.
   - **Transactions** — the simulated payment ledger.
   - **Activity** — the cross-role event feed.
   - **Fee settings** — change the fee model, type, or rate and save it. New simulated checkouts use the new setting; existing records keep the fee that applied when they were created.

---

## Other features worth trying

### Simulated signup

Open https://serve-hub-wine.vercel.app/signup

- Choose **Customer** or **Service provider**.
- Fill in sample details (please use made-up information only).
- Try **Continue with Google** or **Continue with Apple** to see the simulated account chooser.
- Complete the flow to reach a personalized welcome checklist, then enter the workspace.

The signup flow stores a password-free demo profile in your browser. It does not create a real account.

### Guided tours

Each role opens with a short tour that points out the main tools.

- Use **Next step** to advance.
- Minimize or skip the tour at any time.
- To reopen it, use **Start role tour again** in the workspace.

### Provider tools

- **My services** — edit an existing listing, change availability, pause a listing, or create a new sample service.
- **Requests** — accept, decline, and progress bookings.
- **Earnings** — see income from successful simulated transactions and the fee snapshot used.
- **Notifications** — new requests, payment outcomes, service changes, and reviews.

### Administrator tools

- **Users** — the sample customer and provider accounts.
- **Providers** — approve, reject, or return a synthetic provider to pending.
- **Categories** — the taxonomy used by marketplace discovery.
- **Bookings** — search by reference, service, customer, provider, or status.
- **Fee settings** — switch between a customer-paid fee and a provider-deducted fee, choose percentage or fixed, and preview the split.

### Reset the demo

Open https://serve-hub-wine.vercel.app/guide and use **Reset demo data** to restore the original sample records. This is useful before a second walkthrough.

---

## Screen map

### Public

| Screen | Link |
| --- | --- |
| Home | https://serve-hub-wine.vercel.app/ |
| Explore services | https://serve-hub-wine.vercel.app/explore |
| Categories | https://serve-hub-wine.vercel.app/categories |
| Demo entry | https://serve-hub-wine.vercel.app/demo |
| Full demo guide | https://serve-hub-wine.vercel.app/guide |
| Simulated signup | https://serve-hub-wine.vercel.app/signup |

### Customer workspace

Overview, My bookings, Transactions, Notifications, and Profile.

### Provider workspace

Overview, My services, Requests, Earnings, Notifications, and Profile.

### Administrator workspace

Overview, Users, Providers, Categories, Bookings, Transactions, Activity, and Fee settings.

---

## Tips and troubleshooting

- **Use one browser throughout.** Demo records are stored in that browser profile.
- **Can’t find the booking?** Confirm you are in the correct role and open **My bookings** (customer) or **Requests** (provider). Use the booking reference to match it across roles.
- **No checkout button?** Checkout becomes available after the provider accepts the request.
- **No review form?** Reviews become available after the provider marks the booking completed.
- **No Accept button?** The booking may already be accepted, or you may be viewing it as the wrong role.
- **Data looks different from this guide?** Open the demo guide and use **Reset demo data**, then start again.
- **On a phone:** wide admin tables scroll sideways inside their card. The page itself remains usable. Use landscape orientation for the widest tables if helpful.
- **Private/incognito window:** the demo works, but all records disappear when the window is closed.
- **Link does not load?** Try another browser or network, then reload the page.

---

## Demo boundaries

This is a product demonstration, not a production service:

- No real authentication, authorization, database, or multi-user synchronization.
- No real payment processing, settlement, or refunds.
- No real email, SMS, or push notification delivery.
- Provider verification and review states are simulated.
- Administrator actions affect only the local demo data in your browser.
- The sample catalog is intentionally small.

The purpose is to show the product experience and the end-to-end marketplace workflow.
