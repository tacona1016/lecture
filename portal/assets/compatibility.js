import {legacyDestination} from './legacy-routing.js'
import {config} from './site-config.js'
const target=legacyDestination(window.location,config)
if(target)window.location.replace(target)
