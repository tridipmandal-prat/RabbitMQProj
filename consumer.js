import amqp from 'amqplib';
import dbInstance from './db/db.js';
(async function(){ //function to consume and put in db
    try{
        const connection = await amqp.connect('amqp://localhost');
  const channel = await connection.createChannel();

  await channel.assertQueue("data_queue", {durable: false});
  channel.consume("data_queue", async (message)=>{
    if(message != null){
      const data= JSON.parse(message.content);
      console.log("Recieved msg ",data);
      const values =[data.user_name, data.email];
      const query = "INSERT INTO USERTable(USER_NAME, EMAIL) VALUES($1,$2)";
      const res = await dbInstance.query(query,values);
      console.log(res);
      channel.ack(message);
    }
  })
    }
    catch(err){
        console.log("error on consumer ",err)
    }
})();