// keycloak.js
import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url: "https://mcumberidentity.com/",
  realm: "tennis-app",
  clientId: "tennis-react",
});

export default keycloak;