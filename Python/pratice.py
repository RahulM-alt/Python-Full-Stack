import random

secret = random.randint(1, 100)
attempts = 0
max_attempts = 7

print("Guess the number between 1 and 100.")
print("You only have 7 valid attempts.")

while attempts < max_attempts:
    try:
        guess = int(input("Guess a number: "))
    except ValueError:
        print("Invalid input. Enter a whole number between 1 and 100.")
        continue
    if guess < 1 or guess > 100:
        print("enter a number between 1 to 100")
        continue

    attempts += 1

    if secret == guess:
     print("You win!")
     break
    elif secret < guess:
     print("Guess a lower number")
    else:
     print("Guess a higher number")
else:
    print("you loss the correct number was", secret)
   