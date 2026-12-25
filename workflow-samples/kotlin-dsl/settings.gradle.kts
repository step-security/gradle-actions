plugins {
<<<<<<< e6c7cb5bb2943170165c332b33a062f4f2576bec:.github/workflow-samples/kotlin-dsl/settings.gradle.kts
    id("com.gradle.develocity") version "4.2.2"
    id("com.gradle.common-custom-user-data-gradle-plugin") version "2.4.0"
=======
    id("com.gradle.develocity") version "4.6.2"
    id("com.gradle.common-custom-user-data-gradle-plugin") version "2.8.0"
>>>>>>> 0efe712be14d40859538b7477e80c9796f17f5b6:workflow-samples/kotlin-dsl/settings.gradle.kts
}

develocity {
    buildScan {
        termsOfUseUrl = "https://gradle.com/help/legal-terms-of-use"
        termsOfUseAgree = "yes"
        uploadInBackground = false
    }
}

rootProject.name = "kotlin-dsl"

