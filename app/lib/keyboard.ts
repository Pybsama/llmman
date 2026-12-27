// Match React Native Web's TextInput guard. Some browsers report 229
// on the key that confirms a candidate after isComposing has cleared.
export function isComposing(e: { isComposing?: boolean; keyCode?: number }): boolean {
  return !!e.isComposing || e.keyCode === 229;
}
