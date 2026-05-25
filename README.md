# TS Merge Project

A TypeScript project that implements an efficient merge function for three sorted collections without using the built-in `sort()` function.

## Requirement

Implement a function with this interface:
`merge (collection_1: number[], collection_2: number[], collection_3: number[]): number[]`

**Given:**
- `collection_1`, `collection_3`: Sorted from minimum to maximum (Ascending).
- `collection_2`: Sorted from maximum to minimum (Descending).

**Output:**
- Returns a single array sorted in ascending order.
- Time Complexity: $O(n)$ where $n$ is the total number of elements.
- Space Complexity: $O(n)$ for the result array.

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [npm](https://www.npmjs.com/)

## Getting Started

### 1. Installation

Install the necessary dependencies (TypeScript, Jest, ts-jest):

```bash
npm install
```

### 2. Running Tests

Execute the unit tests using Jest:

```bash
npm test
```

### 3. Project Structure

- `src/index.ts`: Contains the `merge` function implementation.
- `test/index.test.ts`: Contains unit tests covering various scenarios (standard cases, empty arrays).
- `tsconfig.json`: TypeScript configuration.
- `jest.config.js`: Jest configuration for TypeScript.

## Implementation Details

The implementation uses three pointers to track the current position in each collection. Since the collections are already sorted (one descending, two ascending), we can efficiently find the minimum value among the current pointers and build the final ascending array in a single pass.
# merge_project
