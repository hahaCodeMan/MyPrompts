import developmentPrompts from './development.js'
import engineeringPrompts from './engineering.js'
import engineeringPracticePrompts from './engineering-practice.js'
import languageGeneralPrompts from './language-general.js'
import languagePlatformPrompts from './language-platform.js'
import developmentAdvancedPrompts from './development-advanced.js'
import engineeringAdvancedPrompts from './engineering-advanced.js'
import languageAdvancedPrompts from './language-advanced.js'
import clientAdvancedPrompts from './client-advanced.js'
import serverAdvancedPrompts from './server-advanced.js'
import mobileAdvancedPrompts from './mobile-advanced.js'
import devopsAdvancedPrompts from './devops-advanced.js'
import productPrompts from './product.js'
import efficiencyPrompts from './efficiency.js'
import writingPrompts from './writing.js'
import marketingPrompts from './marketing.js'
import researchPrompts from './research.js'
import securityPrompts from './security.js'
import devopsPrompts from './devops.js'
import dataEngineeringPrompts from './data-engineering.js'
import clientDesktopPrompts from './client.js'
import serverCorePrompts from './server.js'
import mobilePlatformPrompts from './mobile.js'
import { enhancePrompt } from './quality.js'

const prompts = [
  ...developmentPrompts,
  ...engineeringPrompts,
  ...engineeringPracticePrompts,
  ...languageGeneralPrompts,
  ...languagePlatformPrompts,
  ...developmentAdvancedPrompts,
  ...engineeringAdvancedPrompts,
  ...languageAdvancedPrompts,
  ...clientAdvancedPrompts,
  ...serverAdvancedPrompts,
  ...mobileAdvancedPrompts,
  ...devopsAdvancedPrompts,
  ...productPrompts,
  ...efficiencyPrompts,
  ...writingPrompts,
  ...marketingPrompts,
  ...researchPrompts,
  ...securityPrompts,
  ...clientDesktopPrompts,
  ...serverCorePrompts,
  ...mobilePlatformPrompts,
  ...devopsPrompts,
  ...dataEngineeringPrompts
].map(enhancePrompt)

export default prompts
