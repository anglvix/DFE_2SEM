C

<script>
    import workshops from '../data/workshops'

    export default {
        computed: {
            workshop() {
            const id = Number(this.$route.params.id)

            return workshops.find((workshop) => workshop.id === id)
            }
        },

        watch: {
            '$route.params.id'(newId) {
            console.log('Novo ID:', newId)
            }
        },
        methods: {
            voltar() {
            this.$router.go(-1)
            }
        }
    }
</script>

<style lang="scss" scoped>

</style>