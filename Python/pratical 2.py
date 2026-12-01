while True:
    try:
        n = int(input("Enter a number: "))

        for i in range(1, 11):
            print(n, "x", i, "=", n * i)

    except ValueError:
        print("Error: Please enter a number.")

    while True:
        choice = input("Do you want to continue? (yes/no): ").lower()

        if choice == "yes":
            print()
            

        elif choice == "no":
            print("Program ended.")
            exit()

        else:
            print("Please enter only yes or no.")