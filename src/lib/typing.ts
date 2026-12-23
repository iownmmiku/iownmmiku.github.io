// 栞说话的节奏：一个字一拍，标点后面多停一会儿。at 是这个字冒出来的时间（毫秒）。
export function typing(line: string, start = 0) {
  let t = start;
  return [...line].map((char) => {
    const at = t;
    t += 46 + (/[。！？…]/.test(char) ? 150 : /[，、：；]/.test(char) ? 100 : 0);
    return { char, at };
  });
}
