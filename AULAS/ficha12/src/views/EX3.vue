<template>
    <div v-if="showName">
        <h1>{{ showName }}</h1>
        <label for="seasonSelector"></label>
        <select id="seasonSelector" v-model="selectedSeason" @change="filterSeason()">
            <option v-for="season in seasons" :value="season" :key="season">Season {{ season }}</option>
        </select>
        <table>
            <thead>
                <tr>
                    <th>Episode</th>
                    <th>Name</th>
                    <th>Season</th>
                    <th>Date</th>
                    <th>Rating</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="episode in filteredEpisodes" :key="episode.id">
                    <td>{{ episode.number }}</td>
                    <td>{{ episode.name }}</td>
                    <td>{{ episode.season }}</td>
                    <td>{{ episode.airdate }}</td>
                    <td>{{ episode.rating.average }}</td>

                </tr>
            </tbody>
        </table>
    </div>
    <div v-else>No Info received</div>
</template>

<script>
    import * as api from "../api/api.js"
    export default {
        name:"shows",
        data() {
            return {
                showName: "",
                seasons: [],
                selectedSeason: 1,
                episodes: [],
                filteredEpisodes:[]
            }
        },
        methods:{
            filterSeason(){
            this.filteredEpisodes = this.episodes.filter((episode) => episode.season == this.selectedSeason)
            }
        },
        async mounted(){
            try {
            const data = await api.get("https://api.tvmaze.com", "shows/17861/episodes")
            this.showName = data[0]._links.show.name
            data.forEach(x => {
                    this.seasons.push(x.season)
            });
            this.seasons = new Set(this.seasons)
            this.episodes = data
            this.filterSeason()

            } catch (error) {
            alert(error.message)
            }
        },
        methods:{
            filterSeason(){
                this.filteredEpisodes = this.episodes.filter((episode) => episode.season == this.selectedSeason)
            }
        }
    }
</script>

<style lang="scss" scoped>

</style>