# DECISIONS.md: my design decisions

Write this file **yourself, without AI**. It is short on purpose: at least 5 decisions, a few sentences each. You will be asked about it in your defense.

For each decision: what you decided, what else you considered, and why you chose this.

Ideas: why a table is split in two, why a relationship is many-to-many, where a business rule lives and why, what happens when a parent record is deleted, which role can do what, why an endpoint is nested, something the AI suggested that you rejected.

---

## 1. Role-Based Permissions

**Decided:**

I decided to use three roles in the system: Admin, Treasurer, and Member. Each role has different permissions that determine what users can view, create, update, and delete. I defined these permissions so the AI could follow my requirements instead of making its own decisions about user access.

**Considered instead:**

I could have allowed all authenticated users to access the same features, or decided permissions separately while developing each feature without having a clear role structure.

**Why:**

I chose role-based permissions because each person has different responsibilities in the Filipino Club. For example, the Treasurer manages payments and financial reports, while Members should only access their own information. Having clear roles makes the system more organized, secure, and consistent.

## 2. Separating Payments and Monthly Dues

**Decided:**

I decided to use a many-to-many relationship between Payments and MonthlyDues through the `payment_monthly_dues` pivot table. The pivot table stores the amount of each payment allocated to a particular month.

**Considered instead:**

I could have connected each payment to only one monthly dues record. This would mean that one payment could cover only one month.

**Why:**

I chose the many-to-many relationship because a member might pay for several months in one payment, and one month might also be paid through several smaller payments. This design makes payment tracking more flexible and accurate.

## 3. Separating Donations from Monthly Dues

**Decided:**

I decided that every member must contribute at least ฿30 per month. If a payment is greater than the outstanding dues for the selected months, the extra amount is recorded as a donation.

**Considered instead:**

I could have treated the entire payment as monthly dues or carried the extra amount forward to cover future months.

**Why:**

I chose this approach because the club needs to track monthly dues and donations separately. It also prevents extra payments from automatically being counted as future monthly dues.

## 4. Keeping Payment Allocation Logic in the Backend

**Decided:**

I decided that the backend should calculate how much of a payment goes toward monthly dues and how much becomes a donation. The frontend only sends the payment amount and selected months.

**Considered instead:**

I could have allowed the Vue frontend to calculate the allocation and donation amounts before sending them to the API.

**Why:**

I chose backend calculations because important financial rules should be controlled by the server. This helps prevent incorrect amounts from being submitted or manipulated through the frontend. It also keeps the payment process consistent.

## 5. Using a Separate Event Registration Model

**Decided:**

I decided to use an EventRegistration model to connect MemberProfile and ClubEvent. It stores additional information such as the registration date and registration status.

**Considered instead:**

I could have stored event registrations directly inside the MemberProfile or ClubEvent model without a separate registration model.

**Why:**

I chose a separate model because one member can register for many events, and each event can have many members. The registration also needs its own information, such as the date and status. This makes the relationship easier to manage.
