import random

words = ["rahul", "python", "mango", "apple"]

word = random.choice(words)
shown_word = word[0] + "_" + word[2] + "_" + word[4:]

print("Selected word:", word)  # Testing only

attempts = 6

while attempts > 0:
    print("Find the word:", shown_word)

    letter1 = input("Enter first missing letter: ").lower()
    letter2 = input("Enter second missing letter: ").lower()

    if letter1 == word[1] and letter2 == word[3]:
        print("Correct!")
        break

    print("Wrong letters")
    attempts -= 1
    print("Attempts left:", attempts)

if attempts == 0:
    print("Game over. Correct word:", word)