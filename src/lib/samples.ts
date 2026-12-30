/** The same small program in each language. C++ and Python were run to save this output; Java was not run, there was no compiler. */
export const sampleOutput = "Sum of squares: 50";

export const samples = [
  {
    name: "C++",
    file: "main.cpp",
    code: `#include <iostream>

int main() {
  int total = 0;
  for (int n : {3, 4, 5}) total += n * n;
  std::cout << "Sum of squares: " << total;
}`,
  },
  {
    name: "Java",
    file: "Main.java",
    code: `public class Main {
  public static void main(String[] args) {
    int total = 0;
    for (int n : new int[]{3, 4, 5}) total += n * n;
    System.out.print("Sum of squares: " + total);
  }
}`,
  },
  {
    name: "Python",
    file: "main.py",
    code: `total = 0

for n in (3, 4, 5):
    total += n * n

print("Sum of squares:", total)`,
  },
];
