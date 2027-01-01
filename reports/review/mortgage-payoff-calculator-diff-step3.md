# mortgage-payoff-calculator source diff (step3)
Only src/mortgage-payoff-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/mortgage-payoff-calculator.html
+++ after/src/mortgage-payoff-calculator.html
@@ -372,6 +372,10 @@
     /* ===== ZONE 3 START: Pure Logic Engine ===== */
     // [SEC:constants]
-    // [LIMIT] Term must be 1 to 50 years (1 to 600 months).
+    // [LIMIT] Term must be 1 to 50 years (12 to 600 months).
+    const MIN_TERM_MONTHS = 12;
     const MAX_TERM_MONTHS = 600;
+    // [LIMIT] Start-year guard (not a spec rule): Date.UTC maps years 0-99 to 1900+, so keep 4-digit years in a safe range.
+    const MIN_START_YEAR = 1900;
+    const MAX_START_YEAR = 2200;
     const MAX_YEARS = 50;
     const MAX_RATE_PCT = 100;
@@ -450,5 +454,6 @@
       if (!Number.isFinite(balance) || !Number.isFinite(monthlyRate) || !Number.isFinite(months) || balance <= 0 || monthlyRate < 0 || months < 1) return NaN;
       if (monthlyRate === 0) return balance / months;
-      return (balance * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
+      // expm1/log1p keep the denominator exact for tiny rates, where 1 - (1+r)^-n would cancel to 0.
+      return (balance * monthlyRate) / -Math.expm1(-months * Math.log1p(monthlyRate));
     }
 
@@ -549,5 +554,5 @@
       if (yearsOk && monthsOk) {
         term = years * 12 + months;
-        if (term < 1 || term > MAX_TERM_MONTHS) push("years", MSG.termInvalid);
+        if (term < MIN_TERM_MONTHS || term > MAX_TERM_MONTHS) push("years", MSG.termInvalid);
       }
       const payment = parseAmount(raw.payment);
@@ -561,5 +566,5 @@
       let oneTimeMonth = parseAmount(raw.extraMonth);
       if (oneTimeMonth === null) oneTimeMonth = 1;
-      const termForMonth = Number.isFinite(term) && term >= 1 && term <= MAX_TERM_MONTHS ? term : MAX_TERM_MONTHS;
+      const termForMonth = Number.isFinite(term) && term >= MIN_TERM_MONTHS && term <= MAX_TERM_MONTHS ? term : MAX_TERM_MONTHS;
       if (Number.isNaN(oneTimeMonth) || !Number.isInteger(oneTimeMonth) || oneTimeMonth < 1 || oneTimeMonth > termForMonth) push("extraMonth", MSG.oneTimeMonthInvalid);
       const sm = /^(\d{4})-(\d{2})$/.exec(typeof raw.startMonth === "string" ? raw.startMonth.trim() : "");
@@ -570,5 +575,5 @@
         startYear = Number(sm[1]);
         startMonth = Number(sm[2]);
-        if (startYear < 1900 || startYear > 2200 || startMonth < 1 || startMonth > 12) push("startMonth", MSG.startMonthInvalid);
+        if (startYear < MIN_START_YEAR || startYear > MAX_START_YEAR || startMonth < 1 || startMonth > 12) push("startMonth", MSG.startMonthInvalid);
       }
       if (errors.length) return { ok: false, errors: errors };
```
