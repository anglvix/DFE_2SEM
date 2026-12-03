<template>
    <div>
        <h1>Exemplo de View</h1>
        <Component />
    </div>
</template>

<script>
    import { onMounted } from 'vue'
    import Component from '../components/ComponentExample.vue'
    import { useExampleStore } from '../stores/StoreExample.js'
    const ExampleStore = useExampleStore()

    onMounted(async () => {
        try { await ExampleStore.fetchExample() } catch (e) { alert(e.message) }
    })

    export default {
        components: { Component },
        data() {
            return { data: useExampleStore() }
        }
    }
</script>
