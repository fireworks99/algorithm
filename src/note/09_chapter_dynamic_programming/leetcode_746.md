---
title: leetcode 746. 使用最小花费爬楼梯
order: 1
---

## 问题

[题目链接](https://leetcode.cn/problems/min-cost-climbing-stairs/description/)

给你一个整数数组 `cost` ，其中 `cost[i]` 是从楼梯第 `i` 个台阶向上爬需要支付的费用。

一旦你支付此费用，即可选择向上爬 **一个** 或者 **两个** 台阶。

你可以选择从下标为 `0` 或下标为 `1` 的台阶开始爬楼梯。

请你计算并返回达到楼梯顶部的 **最低** 花费，即最后一步之后的那个位置（下标 `cost.length`）。

> 其他描述方式：给定一个楼梯，你每步可以上 1 阶或者 2 阶，每一阶楼梯上都贴有一个非负整数，表示你在该台阶所需要付出的代价。给定一个非负整数数组 `cost`  ，其中 `cost[i]` 表示在第 `i` 个台阶需要付出的代价， `cost[0]`  为地面（起始点）。请计算最少需要付出多少代价才能到达顶部？



## 思路

动态规划： `dp[i]` 表示到达第 `i` 阶的最小花费。

到达第 `i` 阶有两种方案：

* 从第 `i - 1` 阶上1阶，对应花费为 `dp[i - 1] + cost[i]`
* 从第 `i - 2` 阶上2阶，对应花费为 `dp[i - 2] + cost[i]`

要求最小花费，即取两种方案中的较小值，则

`dp[i] = min(dp[i - 1] + cost[i], dp[i - 2] + cost[i])`

也即 `dp[i] = min(dp[i - 1], dp[i - 2]) + cost[i]` ，这就是状态转移方程。

假设台阶有 `n` 阶，分别对应下标 `[0, n - 1]`，实际求的是 `dp[n]` ，且 `cost[n]` 视为0。



## Code

~~~c++
#include <vector>
#include <iostream>
#include <algorithm>
using namespace std;

int minCostClimbingStairs(vector<int>& cost) {
    int dp[1005];
    dp[0] = cost[0];
    dp[1] = cost[1];
    cost.push_back(0);
    int sz = cost.size(); 
    for(int i = 2; i < sz; ++i) {
        dp[i] = min(dp[i - 1], dp[i - 2]) + cost[i];
    }
    return dp[sz - 1];
}

int main() {
    {
        vector<int> cost = {10,15,20};
        cout << minCostClimbingStairs(cost) << '\n';
    }
    {
        vector<int> cost = {1,100,1,1,1,100,1,1,100,1};
        cout << minCostClimbingStairs(cost) << '\n';
    }
    return 0;
}
~~~



