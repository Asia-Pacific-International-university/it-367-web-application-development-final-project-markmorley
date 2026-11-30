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

## 2. _Decision title_

**Decided:**

**Considered instead:**

**Why:**

## 3.

## 4.

## 5.
