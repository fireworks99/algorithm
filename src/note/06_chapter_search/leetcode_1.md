---
title: leetcode 1. 两数之和
order: 1
---

## 问题

[题目链接](https://leetcode.cn/problems/two-sum/description/)

给定一个整数数组 `nums` 和一个整数`target`，在该数组中找出 **和为** *`target`* 的那 **两个** 整数，并返回它们的数组下标。

## 思路

借助一个哈希表，键值对分别为数组元素和元素索引。循环遍历数组，每轮执行以下步骤。

1. 判断数字 `target - nums[i]` 是否在哈希表中，若是，则直接返回这两个元素的索引。
2. 将键值对 `nums[i]` 和索引 `i` 添加进哈希表。

## Code

~~~c++
#include <vector>
#include <iostream>
#include <unordered_map>
using namespace std;

vector<int> twoSum(vector<int> &nums, int target)
{
    vector<int> ans;
    unordered_map<int, int> dic;
    int sz = nums.size();
    for(int i = 0; i < sz; ++i) {
        if(dic.find(target - nums[i]) != dic.end()) {
            ans.push_back(dic[ target - nums[i] ]);
            ans.push_back(i);
            return ans;
        }
        dic.emplace(nums[i], i);
    }
    return ans;
}

int main() {
    {
        vector<int> nums = {2, 7, 11, 15};
        int target = 9;
        vector<int> res = twoSum(nums, target);
        for(int i = 0; i < res.size(); ++i) {
            cout << res[i] << ' ';
        }
        cout << '\n';
    }
    {
        vector<int> nums = {3, 2, 4};
        int target = 6;
        vector<int> res = twoSum(nums, target);
        for(int i = 0; i < res.size(); ++i) {
            cout << res[i] << ' ';
        }
        cout << '\n';
    }
    {
        vector<int> nums = {3, 3};
        int target = 6;
        vector<int> res = twoSum(nums, target);
        for(int i = 0; i < res.size(); ++i) {
            cout << res[i] << ' ';
        }
        cout << '\n';
    }
    return 0;
}
~~~

