while True:
    try:
        n = int(input("Enter number of rows: "))

        for i in range(1, n + 1):
            print("*" * i)

    except ValueError:
        print("Please enter a number.")
        
    choice = input("Do you want to continue? (yes/no): ").lower()

    if choice == "yes":
        continue 

    elif choice == "no":
        print("Program ended.")
        break

    else:
        print("Please enter only yes or no.")