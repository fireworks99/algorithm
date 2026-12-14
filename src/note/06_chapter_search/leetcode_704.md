---
title: leetcode 704. 二分查找
order: 2
---

## 问题

[题目链接](https://leetcode.cn/problems/binary-search/description/)

给定一个 `n` 个元素有序的（升序）整型数组 `nums` 和一个目标值 `target`  ，写一个函数搜索 `nums` 中的 `target`，如果 `target` 存在返回下标，否则返回 `-1`。

## 思路

二分查找

## Code

~~~c++
#include <vector>
#include <iostream>
using namespace std;

int search(vector<int> &nums, int target)
{
    int i = 0, j = nums.size() - 1;
    while (i <= j)
    {
        int m = i + (j - i) / 2;
        if(nums[m] < target) {
            i = m + 1;
        } else if(nums[m] > target) {
            j = m - 1;
        } else {
            return m;
        }
    }
    return -1;
}

int main()
{
    {
        vector<int> nums = {-1, 0, 3, 5, 9, 12};
        cout << search(nums, 9) << '\n';
    }
    {
        vector<int> nums = {-1, 0, 3, 5, 9, 12};
        cout << search(nums, 2) << '\n';
    }
    return 0;
}
~~~

