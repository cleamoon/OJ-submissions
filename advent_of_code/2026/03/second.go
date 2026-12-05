package main

import (
    "bufio"
    "fmt"
    "os"
    "log"
    "strings"
)

func main() {
	f, err := os.Open("input.txt")
	if err != nil {
		log.Fatal(err)
	}
	defer f.Close()


	var mp [][]bool

	scanner := bufio.NewScanner(f)
	for scanner.Scan() {
		line := scanner.Text()
		str_arr := strings.Split(line, "")
		arr := make([]bool, len(str_arr))
		for i, v := range str_arr {
			arr[i] = v == "#"
		}
		mp = append(mp, arr)
	}

	var ans int = 0;

	for i := 0; i < len(mp); i++ {
		for j := 0; j < len(mp[i]); j++ {
			if !mp[i][j] { continue; }
			for p := 0; p < len(mp[i]); p++ {
				for q := 0; q < len(mp[i]); q++ {
					if p == i && q == j { continue; }
					if !mp[i][j] || !mp[p][q] { continue; }
					dx := p - i;
					dy := q - j;
					cx := p + dy;
					cy := q - dx;
					if cx < 0 || cx >= len(mp) || cy < 0 || cy >= len(mp[i]) { continue; }
					if !mp[cx][cy] { continue; }
					cx = i + dy;
					cy = j - dx;
					if cx < 0 || cx >= len(mp) || cy < 0 || cy >= len(mp[i]) { continue; }
					if !mp[cx][cy] { continue; }
					ans++
				}
			}
		}
	}

	fmt.Println(ans / 4)
}