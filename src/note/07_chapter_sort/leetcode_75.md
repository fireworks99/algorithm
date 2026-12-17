---
title: leetcode 75. 颜色分类
order: 2
---

## 问题

[题目链接](https://leetcode.cn/problems/sort-colors/description/)

给定一个包含红色、白色和蓝色、共 `n` 个元素的数组 `nums` ，**原地** 对它们进行排序，使得相同颜色的元素相邻，并按照红色、白色、蓝色顺序排列。

我们使用整数 0、 1 和 2 分别表示红色、白色和蓝色。

## 思路

**荷兰国旗问题（Dutch National Flag）的三路划分算法**，一次线性扫描、O(1) 额外空间的原地排序。

定义三个指针：left、p、right，将区间`[0, n - 1]`分成四段：

* `[0, left)`：全是0
* `[left, p)`：全是1
* `[p, right]`：尚未访问到
* `(right, n - 1]`：全是2

一次扫描，将0放到左边，2放到右边，1留在原地。

## Code

~~~c++
#include <vector>
#include <iostream>
using namespace std;

void sortColors(vector<int>& nums) {
    int left = 0, p = 0, right = nums.size() - 1;
    while(p <= right) {
        if(nums[p] == 0) {
            swap(nums[p], nums[left]);
            left++, p++;//这里必须p++，否则可能出现p < left
        } else if(nums[p] == 1) {
            p++;
        } else if(nums[p] == 2) {
            swap(nums[p], nums[right]);
            right--;//这里不能执行p++，因为换过来的数据还没看
        }
    }
}

int main() {
    {
        vector<int> nums = {2, 0, 2, 1, 1, 0};
        sortColors(nums);
        int sz = nums.size();
        for(int i = 0; i < sz; ++i) {
            cout << nums[i] << ' ';
        }
        cout << '\n';
    }
    {
        vector<int> nums = {2, 0, 1};
        sortColors(nums);
        int sz = nums.size();
        for(int i = 0; i < sz; ++i) {
            cout << nums[i] << ' ';
        }
        cout << '\n';
    }
    return 0;
}
~~~



## 其他

计数排序，不符合“原地”

~~~c++
#include <vector>
#include <iostream>
using namespace std;

void countingSort(vector<int>& nums) {
    int m = 2;//本体最大元素固定为2
    
    vector<int> counter(m + 1, 0);
    int sz = nums.size();
    for(int i = 0; i < sz; ++i) {
        counter[ nums[i] ]++;
    }

    vector<long long> sum(m + 1, 0);
    sum[0] = counter[0];
    for(int i = 1; i <= m; ++i) {
        sum[i] = sum[i - 1] + counter[i];
    }

    vector<int> ans(sz);
    for(int i = sz - 1; i >= 0; --i) {
        int t = nums[i];
        ans[ sum[t] - 1 ] = t;
        sum[t]--;
    }

    nums = ans;
}

void sortColors(vector<int>& nums) {
    countingSort(nums);
}

int main() {
    {
        vector<int> nums = {2, 0, 2, 1, 1, 0};
        sortColors(nums);
        int sz = nums.size();
        for(int i = 0; i < sz; ++i) {
            cout << nums[i] << ' ';
        }
        cout << '\n';
    }
    {
        vector<int> nums = {2, 0, 1};
        sortColors(nums);
        int sz = nums.size();
        for(int i = 0; i < sz; ++i) {
            cout << nums[i] << ' ';
        }
        cout << '\n';
    }
    return 0;
}
~~~

