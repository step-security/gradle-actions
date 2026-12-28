import {CacheConfig, CacheProvider} from './configuration'
import {BasicCacheService} from './cache-service-basic'
import {BuildResult} from './build-results'
import {CacheOptions, CacheReport, CacheService, CacheStatus} from './cache-service'
import {ProviderNote} from './caching-report'

const ENHANCED_CACHE_UNAVAILABLE_MESSAGE = `Gradle Actions v6 uses Enhanced Caching by default,
which requires a proprietary Gradle library that StepSecurity
is not licensed to redistribute.

To continue using StepSecurity Maintained Gradle Actions,
explicitly configure one of the following:

  cache-provider: basic    # Use open-source caching
  cache-disabled: true     # Disable caching

Learn more: https://github.com/gradle/actions/blob/main/DISTRIBUTION.md`

const BASIC_CACHE_MESSAGE = `Basic Caching: This build uses the basic open-source caching provider.`

const EXTERNAL_CACHE_MESSAGE = `External Caching: Gradle User Home is managed by an external caching provider. This action will not restore or save Gradle User Home.`

class NoOpCacheService implements CacheService {
    constructor(private readonly status: CacheStatus) {}

    async restore(_gradleUserHome: string, _cacheOptions: CacheOptions): Promise<void> {
        return
    }

    async save(
        _gradleUserHome: string,
        _buildResults: BuildResult[],
        _cacheOptions: CacheOptions
    ): Promise<CacheReport> {
        return {status: this.status, entries: []}
    }
}

export async function getCacheService(cacheConfig: CacheConfig): Promise<CacheService> {
    if (cacheConfig.getCacheProvider() === CacheProvider.External) {
        logCacheMessage(EXTERNAL_CACHE_MESSAGE)
        return new NoOpCacheService('external')
    }

    if (cacheConfig.isCacheDisabled()) {
        logCacheMessage('Cache is disabled: will not restore state from previous builds.')
        return new NoOpCacheService('disabled')
    }

    if (cacheConfig.getCacheProvider() === CacheProvider.Basic) {
        logCacheMessage(BASIC_CACHE_MESSAGE)
        return new BasicCacheService()
    }

    throw new Error(ENHANCED_CACHE_UNAVAILABLE_MESSAGE)
}

/**
 * Identifies the caching provider for the Job Summary. Returns `undefined` when
 * caching is disabled or managed externally, since no provider is engaged in that case.
 */
export function getProviderNote(cacheConfig: CacheConfig): ProviderNote | undefined {
    if (cacheConfig.isCacheDisabled() || cacheConfig.getCacheProvider() === CacheProvider.External) {
        return undefined
    }
    return {kind: 'basic'}
}

export function logCacheMessage(message: string): void {
    console.info(message)
}
