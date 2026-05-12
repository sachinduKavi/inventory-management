#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { InventoryManagementStack } from '../infrastructure/stack';
import dotenv from 'dotenv';
dotenv.config();

const app = new cdk.App();
const envName = app.node.tryGetContext('env') || 'dev';
const namespace = app.node.tryGetContext('namespace') || 'inventory-management';

new InventoryManagementStack(
  app,
  `InventoryManagementStack-${envName}-${namespace}`,
  {
    env: {
      account: process.env.CDK_DEFAULT_ACCOUNT,
      region: process.env.CDK_DEFAULT_REGION,
    },
    stackName: `InventoryManagementStack-${envName}-${namespace}`,
    description: 'CDK stack for Inventory Management System',

    /* If you don't specify 'env', this stack will be environment-agnostic.
     * Account/Region-dependent features and context lookups will not work,
     * but a single synthesized template can be deployed anywhere. */
    /* Uncomment the next line to specialize this stack for the AWS Account
     * and Region that are implied by the current CLI configuration. */
    // env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },
    /* Uncomment the next line if you know exactly what Account and Region you
     * want to deploy the stack to. */
    // env: { account: '123456789012', region: 'us-east-1' },
    /* For more information, see https://docs.aws.amazon.com/cdk/latest/guide/environments.html */
  },
);
