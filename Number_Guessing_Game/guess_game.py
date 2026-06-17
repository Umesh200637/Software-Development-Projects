import random

secret_number = random.randint(1, 100)

guess_count = 0

print("Welcome to the Number Guessing Game!")
print("I have selected a number between 1 and 100.")


while True:
    guess = int(input("Enter your guess: "))
    guess_count += 1

    if guess < secret_number:
        print("Too low! Try again.")

    elif guess > secret_number:
        print("Too high! Try again.")

    else:
        print("\nCongratulations! You guessed the number correctly.")
        print("Total number of guesses:", guess_count)
        break