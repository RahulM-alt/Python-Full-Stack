n = int(input("enter a non negative number"))
if n < 0:
    print("invaild enter a non negative number")
else:
    factorial = 1
    for i in range(1, n + 1):
     factorial *= 1
    print("factorials", factorial) 