// スキルデータ
const skills = [
  {
    name: "C",
    icon: "https://cdn.simpleicons.org/c",
    description: "授業で学びました。結構書けます。",
    code: `#include <stdio.h>

int main(void) {
    printf("Hello World!\\n");
    return 0;
}`,
    output: "Hello World!",
  },
  {
    name: "C++",
    icon: "https://cdn.simpleicons.org/cplusplus",
    description:
      "結構書けます。メインで使用しています。競技プログラミングを通して、アルゴリズムやデータ構造を学習しています。",
    code: `#include <iostream>

int main() {
    std::cout << "Hello World!" << std::endl;
    return 0;
}`,
    output: "Hello World!",
  },
  {
    name: "Java",
    icon: "",
    description: "まあまあ書けます。",
    code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello World!");
    }
}`,
    output: "Hello World!",
  },
  {
    name: "python",
    icon: "https://cdn.simpleicons.org/python",
    description:
      "まあまあ書けます。AIのAPIを使ったり、flaskでサーバーを立てたりしたことがあります。",
    code: `print("Hello World!")`,
    output: "Hello World!",
  },
  {
    name: "rust",
    icon: "https://cdn.simpleicons.org/rust/_/FFFFFF",
    description: "勉強中です。",
    code: `println!("Hello World!");`,
    output: "Hello World!",
  },
  {
    name: "HTML",
    icon: "https://cdn.simpleicons.org/html5",
    description: "Webページの構造を作成するために使用しています。",
    code: `<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <title>Hello World</title>
</head>
<body>
    <h1>Hello World!</h1>
</body>
</html>`,
    output: "Hello World!",
  },
  {
    name: "CSS",
    icon: "https://cdn.simpleicons.org/css",
    description: "Webページのレイアウトやデザインの実装に使用しています。",
    code: `/* HTMLの .hello 要素に適用するスタイル */
.hello {
    color: #8AD8E4;
    font-size: 2rem;
    font-weight: bold;
}

.hello::after {
    content: "Hello World!";
}`,
    output: "Hello World!",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.simpleicons.org/javascript",
    description:
      "Webサイトの動的な機能や、ビジュアライザの開発に使用しています。",
    code: `console.log("Hello World!");`,
    output: "Hello World!",
  },
  {
    name: "Brainfuck",
    icon: "",
    description:
      "難解言語の1つで、8種類の文字だけで書きます。AtCoderで時々使っています。",
    code: `++++++++++[>+++++++>++++++++++>+++>+<<<<-]
>++.>+.+++++++..+++.>++.<<+++++++++++++++.>.+++.------.--------.>+.>.`,
    output: "Hello World!",
  },
  {
    name: "emojicode",
    icon: "",
    description:
      "難解言語の1つで、絵文字で書きます。最近(2026 11)よく書いています。",
    code: "😀 🔤Hello World!🔤❗️",
    output: "Hello World!",
  },
];
