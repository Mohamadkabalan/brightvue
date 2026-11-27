import Vue from "vue";

declare module "vue/types/vue" {
  interface Vue {
    /** Google Maps API key, read from VUE_APP_GOOGLE_MAPS_API_KEY at build time. */
    $mapsKey: string;
  }
}
