import tmi from 'tmi.js'

export const useTwitchChat = () => {
  const chats = ref<any[]>([])

  onMounted(() => {
    const client = new tmi.Client({
      channels: ['YOUR_CHANNEL']
    })

    client.connect()

    client.on('message', (_, tags, msg) => {
      chats.value.push({
        id: Date.now(),
        user: tags['display-name'],
        text: msg
      })

      if (chats.value.length > 20) chats.value.shift()
    })
  })

  return { chats }
}
