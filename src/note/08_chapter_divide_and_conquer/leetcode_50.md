---
title: leetcode 50. Pow(x, n)
order: 1
---

## 问题

[题目链接](https://leetcode.cn/problems/powx-n/description/)

实现 [pow(*x*, *n*)](https://www.cplusplus.com/reference/valarray/pow/) ，即计算 `x` 的整数 `n` 次幂函数（即，\(x^n\)）。

## 思路

**分治**实现**快速幂**，需要注意幂可能为负值，此时运用 \(a^{-n} = \frac{1}{a^n}\) ，另外注意如果幂是int里最小负值，即\(-2^{31}\)，那么转为正数会超出int范围，改用long。

## Code

~~~c++
#include <iostream>
using namespace std;

double myPow(double x, long n) {
    if(n == 0) {
        return 1;
    } else if(n < 0) {
        return 1 / myPow(x, -n);
    } else {
        double half = myPow(x, n >> 1);
        if(n % 2 == 0) {
            return half * half;
        } else {
            return half * half * x;
        }
    }
}

int main() {
    {
        double x = 2.00000;
        int n = 10;
        cout << myPow(x, n) << '\n';
    }
    {
        double x = 2.10000;
        int n = 3;
        cout << myPow(x, n) << '\n';
    }
    {
        double x = 2.00000;
        int n = -2;
        cout << myPow(x, n) << '\n';
    }
    return 0;
}
~~~

