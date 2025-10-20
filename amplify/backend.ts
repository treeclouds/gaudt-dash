import { defineBackend } from '@aws-amplify/backend';
import { Policy, PolicyStatement } from "aws-cdk-lib/aws-iam";
import { auth } from './auth/resource';
// import { data } from './data/resource';
import { storage } from './storage/resource';

/**
 * @see https://docs.amplify.aws/react/build-a-backend/ to add storage, functions, and more
 */
const backend = defineBackend({
  auth,
  // data,
  storage
});

// create a new API stack
const apiStack = backend.createStack("api-stack");

// create a new IAM policy to allow Invoke access to the API
const apiPolicy = new Policy(apiStack, "ApiPolicy", {
  statements: [
    new PolicyStatement({
      actions: ["execute-api:Invoke"],
      resources: [
        "arn:aws:execute-api:ap-northeast-1:026371485939:gdf0vh167i/*/*",
      ],
    }),
  ],
});


// attach the policy to the authenticated and unauthenticated IAM roles
backend.auth.resources.authenticatedUserIamRole.attachInlinePolicy(apiPolicy);
backend.auth.resources.unauthenticatedUserIamRole.attachInlinePolicy(apiPolicy);