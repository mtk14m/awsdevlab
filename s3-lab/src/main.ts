import { S3Client, ListBucketsCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { GetObjectCommand } from '@aws-sdk/client-s3'


async function main() {
  const client = new S3Client({ region: 'eu-west-3' });
  const response = await client.send(new ListBucketsCommand({}))
  response.Buckets?.forEach(b => {
    console.log(`${b.Name} -> ${b.CreationDate}`)
  })

  const bucketName = "minou-dev-lab-mtk14m-2026"
  const fileName = "test.txt"
  const command = new GetObjectCommand({
    Bucket: bucketName,
    Key: fileName
  })

  const url = await getSignedUrl(
    client,
    command,
    { expiresIn: 300 }
  )

  console.log(`lien:${url}`);
}

main()