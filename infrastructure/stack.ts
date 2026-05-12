import * as cdk from 'aws-cdk-lib';
import { SamlConsolePrincipal } from 'aws-cdk-lib/aws-iam';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import { AATDatabase } from './dynamodb';

export class InventoryManagementStack extends cdk.Stack {
  constructor(scope: cdk.App, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    new AATDatabase(this, 'AATDatabase', props?.env?.region, props?.stackName);
  }
}
