/* eslint-disable @typescript-eslint/no-unnecessary-type-assertion */
import baseConfig from '@repo/eslint-config/base'
import reactConfig from '@repo/eslint-config/react'
import tseslint, { type ConfigArray } from 'typescript-eslint'

export default tseslint.config(...baseConfig, ...reactConfig) as ConfigArray
