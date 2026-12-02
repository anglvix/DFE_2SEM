<template>
    <div>
        <h2>Exemplo de Componente</h2>
    </div>
</template>

<script>
    import { useExampleStore } from '../stores/StoreExample.js'
    export default {
        props: {
            //component: {
            //    type: Object,
            //    required: true
            //}
        },
        data() {
            return {
                code: ''
            }
        },
        methods: {
          
        }
    }
</script>
