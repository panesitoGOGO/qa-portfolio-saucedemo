# Swag Labs (`saucedemo.com`) — Functional Test Suite

**Environment:** Windows 11, Google Chrome  
**Target URL:** https://www.saucedemo.com/

---

## TC-01: Successful Login with Valid Standard User
* **Priority:** High
* **Preconditions:** User is on the login page (`https://www.saucedemo.com/`).
* **Steps:**
  1. Enter `standard_user` into the **Username** field.
  2. Enter `secret_sauce` into the **Password** field.
  3. Click the **Login** button.
* **Expected Result:** User is redirected to `/inventory.html` and the product catalog is displayed properly.

---

## TC-02: Blocked User Login Validation
* **Priority:** High
* **Preconditions:** User is on the login page (`https://www.saucedemo.com/`).
* **Steps:**
  1. Enter `locked_out_user` into the **Username** field.
  2. Enter `secret_sauce` into the **Password** field.
  3. Click the **Login** button.
* **Expected Result:** User remains on the login page and sees the error message: `Epic sadface: Sorry, this user has been locked out.`

---

## TC-03: Add and Remove Product from Shopping Cart
* **Priority:** Medium
* **Preconditions:** Logged in as `standard_user` on `/inventory.html` with an empty cart.
* **Steps:**
  1. Click **Add to cart** on `Sauce Labs Backpack`.
  2. Verify the shopping cart icon badge updates to `1`.
  3. Click **Remove** on the same product.
* **Expected Result:** The button returns to **Add to cart** and the cart badge disappears (cart is empty).

---

## TC-04: Complete Valid Checkout Flow (Happy Path)
* **Priority:** Critical
* **Preconditions:** Logged in as `standard_user` with at least one item in the cart, on `/cart.html`.
* **Steps:**
  1. Click **Checkout**.
  2. Enter `John` in **First Name**, `Doe` in **Last Name**, and `32000` in **Zip/Postal Code**.
  3. Click **Continue**.
  4. Review item details and total price on `/checkout-step-two.html`, then click **Finish**.
* **Expected Result:** User is redirected to `/checkout-complete.html` and sees the confirmation message `Thank you for your order!`.

---

## TC-05: Checkout Validation with Missing First Name
* **Priority:** High
* **Preconditions:** Logged in as `standard_user` with one item in the cart, on `/checkout-step-one.html`.
* **Steps:**
  1. Leave **First Name** empty.
  2. Enter `Doe` in **Last Name** and `32000` in **Zip/Postal Code**.
  3. Click **Continue**.
* **Expected Result:** User stays on `/checkout-step-one.html` and sees the error message: `Error: First Name is required`.
