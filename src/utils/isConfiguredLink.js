export default function isConfiguredLink(value) {
  return typeof value === 'string' && value.length > 0 && !value.startsWith('TODO_')
}
