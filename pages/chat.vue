<script setup lang="ts">
import tmi from 'tmi.js'

const chats = ref<any[]>([])

onMounted(() => {
    const client = new tmi.Client({
        channels: ['ReienOkami']
    })

    client.connect()

    client.on('message', (_, tags, message) => {
        chats.value.push({
            id: Date.now(),
            user: tags['display-name'],
            text: message
        })

        if (chats.value.length > 20) {
            chats.value.shift()
        }
    })

    chats.value.push(
        { id: 1, user: 'TestUser', text: 'Hello OBS!' },
        { id: 2, user: 'SpiritFox', text: 'แชททดสอบ ✨' },
        { id: 3, user: 'Gamer123', text: 'This is a sample message.' },
        { id: 4, user: 'ChatBot', text: 'Welcome to the stream!' }
    )
})
</script>

<template>
    <div class="chat">
        <div v-for="c in chats" :key="c.id" class="msg">
            <span class="user">{{ c.user }}:</span>
            <span>{{ c.text }}</span>
        </div>
    </div>
</template>

<style scoped>
.chat {
    width: 400px;
    height: 900px;
    padding: 10px;
    overflow: hidden;
    background: transparent;
    font-family: Arial, sans-serif;
}

.msg {
    margin-bottom: 8px;
    background: rgba(0, 0, 0, 0.6);
    border-radius: 12px;
    padding: 8px 12px;
    color: white;
    animation: fadeIn 0.25s ease;
}

.user {
    font-weight: bold;
    color: #7cf7d4;
    margin-right: 4px;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
