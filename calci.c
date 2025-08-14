#include<stdio.h>
#include<stdlib.h>
#include<math.h>
void main()
{int n, a, b, res;
    while(1)
    {
   
    
    printf("Welcome to Calculator\n");
    printf("1. Addition\n");    
    printf("2. Subtraction\n");
    printf("3. Multiplication\n");
    printf("4. Division\n");
    scanf("%d", &n);
    printf("Enter two numbers\n");
    scanf("%d%d",&a ,&b);

    switch (n)

    {case(1): printf("%d\n", a+b);
        break;
     case(2): printf("%d\n", a-b);
        break;
        case(3): printf("%d\n", a*b);
        break;
        case(4): printf("%d\n", a/b);
        break;



    }
    }
    }

