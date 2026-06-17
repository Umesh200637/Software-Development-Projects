p = float(input("Enter Your Principal Ammount : "))
a = float(input("Enter your Interest Rate (%) : "))
years = float(input("Enter the Loan tenure (in years)"))

R = a / (12 * 100)


N = years * 12

# Calculate EMI
EMI = (p * R * (1 + R) ** N) / ((1 + R) ** N - 1)


print("\n----- EMI DETAILS -----")
print(f"Principal Amount : ₹{p:,.2f}")
print(f"Interest Rate    : {a}% per annum")
print(f"Loan Tenure      : {years} years ({N} months)")
print(f"Monthly EMI      : ₹{EMI:,.2f}")