---
title: leetcode 46. 全排列
order: 4
---

## 问题

[题目链接](https://leetcode.cn/problems/permutations/description/)

给定一个不含重复数字的数组 `nums` ，返回其 *所有可能的全排列* 。你可以 **按任意顺序** 返回答案。

## 思路

DFS寻找全部答案

## Code

~~~c++
#include <vector>
#include <cstring>
#include <iostream>
using namespace std;

void DFS(vector<int>& nums, bool * vis, vector<vector<int>>& ans, vector<int>& path) {
    int sz = nums.size();

    if(path.size() == sz) {
        ans.push_back(path);
        return;
    }
    
    for(int i = 0; i < sz; ++i) {
        if(!vis[i]) {
            path.push_back(nums[i]);
            vis[i] = true;

            DFS(nums, vis, ans, path);

            path.pop_back();
            vis[i] = false;
        }
    }
}

vector<vector<int>> permute(vector<int>& nums) {
    int n = nums.size();
    bool vis[n];
    memset(vis, 0, sizeof(vis));

    vector<vector<int>> ans;
    vector<int> path;
    DFS(nums, vis, ans, path);
    return ans;
}

int main() {
    {
        vector<int> nums = {1, 2, 3};
        vector<vector<int>> ans = permute(nums);
        int sz = ans.size();
        int len = nums.size();
        for(int i = 0; i < sz; ++i) {
            for(int j = 0; j < len; ++j) {
                cout << ans[i][j] << ' ';
            }
            cout << '\n';
        }
        cout << "------------------------------\n";
    }
    {
        vector<int> nums = {0, 1};
        vector<vector<int>> ans = permute(nums);
        int sz = ans.size();
        int len = nums.size();
        for(int i = 0; i < sz; ++i) {
            for(int j = 0; j < len; ++j) {
                cout << ans[i][j] << ' ';
            }
            cout << '\n';
        }
        cout << "------------------------------\n";
    }
    {
        vector<int> nums = {1};
        vector<vector<int>> ans = permute(nums);
        int sz = ans.size();
        int len = nums.size();
        for(int i = 0; i < sz; ++i) {
            for(int j = 0; j < len; ++j) {
                cout << ans[i][j] << ' ';
            }
            cout << '\n';
        }
        cout << "------------------------------\n";
    }
    return 0;
}
~~~

