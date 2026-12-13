---
title: leetcode 1971. 寻找图中是否存在路径
order: 1
---

## 问题

[题目链接](https://leetcode.cn/problems/find-if-path-exists-in-graph/description/)

无向图，给定N个点，以及某些点之间的边，问是否存在一条路径从点A到点B。

## 思路

* 思路一：DFS或BFS搜索

  我这里第一次用DFS超时了，然后想办法剪枝：建立一个 impossible 数组，当`DFS(arr[cur])`之后，**经由 cur 这一节点的所有可能性都看过了**，无论找到与否，后续搜索就不要再访问它了。将 impossible[cur] 标为 true，下次遇到直接 return。

* 思路二：并查集

  最后判断 source 与 destination 是否属于同一并查集的时候，写了`pre[source] == pre[destination]`，后来调试发现`pre[source]`可能不是 source 的祖先，必须由`found(source)`来表示 source 祖先。

  

## Code



### DFS剪枝

~~~c++
#include <vector>
#include <cstring>
#include <iostream>
using namespace std;

void DFS(int cur, int destination, bool * vis, bool * impossiable, vector<vector<int>> &arr, bool &flag)
{
    if (cur == destination || flag)
    {
        flag = true;
        return;
    }

    if(impossiable[cur]) return;

    vis[cur] = true;

    for (int i = 0; i < arr[cur].size(); ++i)
    {
        if (!vis[arr[cur][i]])
        {
            DFS(arr[cur][i], destination, vis, impossiable, arr, flag);
        }
    }

    vis[cur] = false;
    impossiable[cur] = true;
}

bool validPath(int n, vector<vector<int>> &edges, int source, int destination)
{
    vector<vector<int>> arr(n);
    int sz = edges.size();
    for (int i = 0; i < sz; ++i)
    {
        arr[edges[i][0]].push_back(edges[i][1]);
        arr[edges[i][1]].push_back(edges[i][0]);
    }

    // for(int i = 0; i < n; ++i) {
    //     for(int j = 0; j < arr[i].size(); ++j) {
    //         cout << arr[i][j] << ' ';
    //     }
    //     cout << '\n';
    // }
    bool vis[n];
    memset(vis, 0, sizeof(vis));//不填充0则里面是随机值
    bool impossible[n];
    memset(impossible, 0, sizeof(impossible));
    bool flag = false;
    DFS(source, destination, vis, impossible, arr, flag);

    return flag;
}

int main()
{
    {
        int n = 3;
        vector<vector<int>> edges = {{0, 1}, {1, 2}, {2, 0}};
        int source = 0;
        int destination = 2;
        cout << validPath(n, edges, source, destination);
    }

    cout << "------------------------------\n";

    {
        int n = 6;
        vector<vector<int>> edges = {{0, 1}, {0, 2}, {3, 5}, {5, 4}, {4, 3}};
        int source = 0;
        int destination = 5;
        cout << validPath(n, edges, source, destination);
    }

    cout << "------------------------------\n";

    {
        int n = 5;
        vector<vector<int>> edges = {{0, 4}};
        int source = 0;
        int destination = 4;
        cout << validPath(n, edges, source, destination);
    }
    return 0;
}
~~~



### 并查集

~~~c++
#include <vector>
#include <iostream>
using namespace std;
const int N = 2e5+5;

int pre[N];

int found(int x) {
    if(pre[x] != x) 
        pre[x] = found(pre[x]);
    return pre[x];
}

void unite(int x, int y) {
    int a = found(x);
    int b = found(y);
    if(a != b) {
        pre[a] = b;
    }
    return;
}

bool validPath(int n, vector<vector<int>> &edges, int source, int destination)
{
    
    for(int i = 0; i < n; ++i) {
        pre[i] = i;
    }

    vector<vector<int>> arr(n);
    int sz = edges.size();
    for (int i = 0; i < sz; ++i) {
        unite(edges[i][0], edges[i][1]);
    }

    // cout << "结果：\n"; 
    // for(int i = 0; i < n; ++i) {
    //     cout << pre[i] << ' ';
    // }
    // cout << '\n';

    return found(source) == found(destination);
}

int main()
{
    {
        int n = 3;
        vector<vector<int>> edges = {{0, 1}, {1, 2}, {2, 0}};
        int source = 0;
        int destination = 2;
        cout << validPath(n, edges, source, destination);
    }

    cout << "------------------------------\n";

    {
        int n = 6;
        vector<vector<int>> edges = {{0, 1}, {0, 2}, {3, 5}, {5, 4}, {4, 3}};
        int source = 0;
        int destination = 5;
        cout << validPath(n, edges, source, destination);
    }

    cout << "------------------------------\n";

    {
        int n = 5;
        vector<vector<int>> edges = {{0, 4}};
        int source = 0;
        int destination = 4;
        cout << validPath(n, edges, source, destination);
    }

    cout << "------------------------------\n";

    {
        int n = 10;
        vector<vector<int>> edges = {{2,6},{4,7},{1,2},{3,5},{7,9},{6,4},{9,8},{0,1},{3,0}};;
        int source = 0;
        int destination = 4;
        cout << validPath(n, edges, source, destination);
    }
    return 0;
}
~~~



