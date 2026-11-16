class Solution {
private:
  const double abs(double i) {
    if (i < 0)
      return -i;
    else
      return i;
  }

  int floor_sqrt(int num) {
    double n = (double)num;
    double sqrt = n / 2.0;
    while (abs(sqrt * sqrt - n) > 1e-5) {
      sqrt = 0.5 * (sqrt + n / sqrt);
    }
    return (int)sqrt;
  }

public:
  bool isPerfectSquare(int num) {
    auto sqrt = floor_sqrt(num);
    return sqrt * sqrt == num;
  }
};
