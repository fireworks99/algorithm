---
title: leetcode 35. 搜索插入位置
order: 3
---

## 问题

[题目链接](https://leetcode.cn/problems/search-insert-position/description/)

给定一个排序数组和一个目标值，在数组中找到目标值，并返回其索引。如果目标值不存在于数组中，返回它将会被按顺序插入的位置。

## 思路

二分查找，如果程序最终走出了 while 循环，即目标不在数组中，此时 `i`是正序遍历过程中第一个比目标值大的元素下标，`j`是逆序遍历过程中第一个比目标值小的元素下标，因此插入位置是`j + 1`

## Code

~~~c++
#include <vector>
#include <iostream>
using namespace std;

int searchInsert(vector<int> &nums, int target)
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
    // cout << i << ' ' << j << '\n';
    return j + 1;
}

int main()
{
    vector<int> nums = {1, 3, 5, 6};
    cout << searchInsert(nums, 5) << '\n';
    cout << searchInsert(nums, 2) << '\n';
    cout << searchInsert(nums, 7) << '\n';
    return 0;
}
~~~

