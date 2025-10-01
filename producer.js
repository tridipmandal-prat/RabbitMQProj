import amqp from 'amqplib'

(async function(){ // to produce data and send to queue
  const connection = await amqp.connect('amqp://localhost');
        const channel = await connection.createChannel();
        const exchange = "data_exchange";
        const routingKey = "save_data";
         const dataInsideQ = {
            user_name:"user 1",
            email: " abc1@gmail.com"
         }
        await channel.assertExchange(exchange, "direct", {durable: true});
        await channel.assertQueue("data_queue", {durable: false});
        await channel.bindQueue("data_queue", exchange, routingKey);

        channel.publish(exchange, routingKey, Buffer.from(JSON.stringify(dataInsideQ)));

        console.log(" data sent to store in db ",dataInsideQ);

        setTimeout(() => {
             connection.close();
        }, 500);
})();