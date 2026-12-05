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

	for i := 0; i < len(mp) - 1; i++ {
		for j := 0; j < len(mp[i]) - 1; j++ {
			if !mp[i][j] { continue; }
			for k := j + 1; k < len(mp[i]); k++ {
				if !mp[i][k] { continue; }
				if k - j + i >= len(mp) { continue; }
				if !mp[k - j + i][j] { continue; }
				if !mp[k - j + i][k] { continue; }
				ans++
			}
		}
	}

	fmt.Println(ans)
}