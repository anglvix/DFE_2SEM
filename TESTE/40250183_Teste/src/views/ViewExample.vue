<template>
    <div>
        <h1>Exemplo de View</h1>
        <Component />
    </div>
</template>

<script>
    import Component from '../components/ComponentExample.vue'
    import { useExampleStore } from '../stores/StoreExample.js'
    export default {
        components: { Component },
        data() {
            return { data: useExampleStore() }
        }
    }
</script>
