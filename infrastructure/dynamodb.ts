import { RemovalPolicy } from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import { Construct } from 'constructs';

export class AATDatabase extends Construct {
  constructor(
    scope: Construct,
    id: string,
    env: string | undefined,
    namespace: string | undefined,
  ) {
    super(scope, id);

    // Create DynamoDB tables
    this.createTable(env, namespace, 'inventory', 'InventoryTable');
    this.createTable(env, namespace, 'orders', 'OrdersTable');
    this.createTable(env, namespace, 'users', 'UsersTable');
  }

  private createTable(
    env: string | undefined,
    namespace: string | undefined,
    tableName: string,
    id: string,
  ) {
    const table = new dynamodb.Table(this, id, {
      tableName: `${tableName}-${env}-${namespace}`,
      partitionKey: { name: 'id', type: dynamodb.AttributeType.STRING },
      removalPolicy: RemovalPolicy.DESTROY, // NOT recommended for production code
    });
    table.addGlobalSecondaryIndex({
      indexName: 'gsi1',
      partitionKey: { name: 'gsi1pk', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'gsi1sk', type: dynamodb.AttributeType.STRING },
    });
    table.addGlobalSecondaryIndex({
      indexName: 'gsi2',
      partitionKey: { name: 'gsi2pk', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'gsi2sk', type: dynamodb.AttributeType.STRING },
    });

    return table;
  }
}
