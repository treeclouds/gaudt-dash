import { Amplify } from "aws-amplify";
import outputs from "@/amplify_outputs.json";
import { getUrl } from "aws-amplify/storage";
import { downloadData } from 'aws-amplify/storage';

Amplify.configure(outputs);

export const getS3BucketUrl = (): string => {
  const bucketName = outputs?.storage?.bucket_name;
  if (!bucketName) {
    throw new Error("S3 bucket name not found in outputs.");
  }
  return `s3://${bucketName}`;
};

export const fetchS3Url = async (key: string): Promise<URL | null> => {
  try {
    const { url } = await getUrl({ path: key });
    return url;
  } catch (e) {
    console.error("fetchS3Url error:", e);
    return null;
  }
};

export async function getLayersJson(path: string) {
  try {
    const downloadResult = await downloadData({
      path: path
    }).result;
    const text = await downloadResult.body.text();
    const json = JSON.parse(text);
    return json;

  } catch (error) {
    console.log('Error : ', error);
    return null;
  }
}