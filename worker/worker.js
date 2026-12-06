export default {

  async fetch(request, env) {

    const url = new URL(request.url);

    const path = url.pathname;

    const corsHeaders = {

      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods":
      "GET,POST,PUT,DELETE,OPTIONS",

      "Access-Control-Allow-Headers":
      "Content-Type, Authorization"

    };

    if(request.method === "OPTIONS"){

      return new Response(null, {
        headers:corsHeaders
      });

    }

    try {

      /*
      ==================================
      AUTH LOGIN
      ==================================
      */

      if(

        path === "/api/auth/login" &&
        request.method === "POST"

      ){

        const body =
        await request.json();

        const user =

        await env.DB

        .prepare(

          `
          SELECT *
          FROM users
          WHERE username = ?
          LIMIT 1
          `

        )

        .bind(body.username)

        .first();

        if(!user){

          return Response.json(

            {

              success:false,

              message:
              "User not found"

            },

            {

              status:401,
              headers:corsHeaders

            }

          );

        }

        const validPassword =

        user.password_hash ===
        body.password;

        if(!validPassword){

          return Response.json(

            {

              success:false,

              message:
              "Invalid password"

            },

            {

              status:401,
              headers:corsHeaders

            }

          );

        }

        return Response.json(

          {

            success:true,

            token:
            crypto.randomUUID(),

            user:{

              id:user.id,

              username:
              user.username,

              email:
              user.email,

              display_name:
              user.display_name,

              avatar_url:
              user.avatar_url,

              bio:
              user.bio,

              birthday:
              user.birthday

            }

          },

          {

            headers:corsHeaders

          }

        );

      }

      /*
      ==================================
      PROFILE
      ==================================
      */

      if(

        path === "/api/profile" &&
        request.method === "GET"

      ){

        const profile =

        await env.DB

        .prepare(

          `
          SELECT *
          FROM users
          LIMIT 1
          `

        )

        .first();

        return Response.json(

          profile || {},

          {

            headers:corsHeaders

          }

        );

      }

      /*
      ==================================
      DASHBOARD
      ==================================
      */

      if(

        path === "/api/dashboard"

      ){

        const users =

        await env.DB

        .prepare(

          `
          SELECT
          COUNT(*) AS total
          FROM users
          `

        )

        .first();

        const memories =

        await env.DB

        .prepare(

          `
          SELECT
          COUNT(*) AS total
          FROM memories
          `

        )

        .first();

        const messages =

        await env.DB

        .prepare(

          `
          SELECT
          COUNT(*) AS total
          FROM messages
          `

        )

        .first();

        return Response.json(

          {

            users,

            memories,

            messages

          },

          {

            headers:corsHeaders

          }

        );

      }

      /*
      ==================================
      EVENTS GET
      ==================================
      */

      if(

        path === "/api/events" &&
        request.method === "GET"

      ){

        const results =

        await env.DB

        .prepare(

          `
          SELECT *
          FROM calendar_events
          ORDER BY start_time
          `

        )

        .all();

        return Response.json(

          results.results || [],

          {

            headers:corsHeaders

          }

        );

      }

      /*
      ==================================
      EVENTS POST
      ==================================
      */

      if(

        path === "/api/events" &&
        request.method === "POST"

      ){

        const body =

        await request.json();

        await env.DB

        .prepare(

          `
          INSERT INTO
          calendar_events
          (

            creator_id,

            title,

            description,

            start_time,

            end_time

          )

          VALUES

          (
            1,
            ?,
            ?,
            ?,
            ?
          )
          `

        )

        .bind(

          body.title,

          body.description,

          body.start_time,

          body.end_time

        )

        .run();

        return Response.json(

          {

            success:true

          },

          {

            headers:corsHeaders

          }

        );

      }

      /*
      ==================================
      MESSAGES GET
      ==================================
      */

      if(

        path === "/api/messages" &&
        request.method === "GET"

      ){

        const results =

        await env.DB

        .prepare(

          `
          SELECT *
          FROM messages
          ORDER BY created_at DESC
          `

        )

        .all();

        return Response.json(

          results.results || [],

          {

            headers:corsHeaders

          }

        );

      }

      /*
      ==================================
      MESSAGES POST
      ==================================
      */

      if(

        path === "/api/messages" &&
        request.method === "POST"

      ){

        const body =

        await request.json();

        await env.DB

        .prepare(

          `
          INSERT INTO messages
          (

            conversation_id,

            sender_id,

            message

          )

          VALUES

          (
            1,
            1,
            ?
          )
          `

        )

        .bind(

          body.message

        )

        .run();

        return Response.json(

          {

            success:true

          },

          {

            headers:corsHeaders

          }

        );

      }

      /*
      ==================================
      QUESTIONS
      ==================================
      */

      if(

        path === "/api/questions" &&
        request.method === "GET"

      ){

        const results =

        await env.DB

        .prepare(

          `
          SELECT *
          FROM questions
          ORDER BY created_at DESC
          `

        )

        .all();

        return Response.json(

          results.results || [],

          {

            headers:corsHeaders

          }

        );

      }

      /*
      ==================================
      MEMORIES
      ==================================
      */

      if(

        path === "/api/memories"

      ){

        const results =

        await env.DB

        .prepare(

          `
          SELECT *
          FROM memories
          ORDER BY created_at DESC
          `

        )

        .all();

        return Response.json(

          results.results || [],

          {

            headers:corsHeaders

          }

        );

      }

      /*
      ==================================
      ADVENTURES
      ==================================
      */

      if(

        path === "/api/adventures"

      ){

        const results =

        await env.DB

        .prepare(

          `
          SELECT *
          FROM bucket_list
          `

        )

        .all();

        return Response.json(

          results.results || [],

          {

            headers:corsHeaders

          }

        );

      }

      /*
      ==================================
      GIFTS
      ==================================
      */

      if(

        path === "/api/gifts"

      ){

        const results =

        await env.DB

        .prepare(

          `
          SELECT *
          FROM gift_ideas
          `

        )

        .all();

        return Response.json(

          results.results || [],

          {

            headers:corsHeaders

          }

        );

      }

      /*
      ==================================
      SETTINGS
      ==================================
      */

      if(

        path === "/api/settings"

      ){

        return Response.json(

          {

            darkMode:true,

            notifications:true

          },

          {

            headers:corsHeaders

          }

        );

      }

      return Response.json(

        {

          success:false,

          message:"Not Found",

          path

        },

        {

          status:404,

          headers:corsHeaders

        }

      );

    }

    catch(error){

      return Response.json(

        {

          success:false,

          error:error.message,

          stack:error.stack

        },

        {

          status:500,

          headers:corsHeaders

        }

      );

    }

  }

};
