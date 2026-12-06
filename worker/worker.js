export default {
  async fetch(request, env) {

    const url = new URL(request.url);
    const path = url.pathname;

    try {

      // LOGIN

      if (
        path === "/api/auth/login" &&
        request.method === "POST"
      ) {

        const body =
          await request.json();

        const user =
          await env.DB
            .prepare(`
              SELECT *
              FROM users
              WHERE username = ?
            `)
            .bind(body.username)
            .first();

        if (!user) {

          return Response.json({
            success: false,
            message: "User not found"
          }, { status: 401 });

        }

        return Response.json({
          success: true,
          token: crypto.randomUUID(),
          user
        });
      }

      // PROFILE

      if (
        path === "/api/profile" &&
        request.method === "GET"
      ) {

        const profile =
          await env.DB
            .prepare(`
              SELECT *
              FROM users
              LIMIT 1
            `)
            .first();

        return Response.json(profile);
      }

      // CALENDAR EVENTS

      if (
        path === "/api/events" &&
        request.method === "GET"
      ) {

        const results =
          await env.DB
            .prepare(`
              SELECT *
              FROM calendar_events
              ORDER BY start_time
            `)
            .all();

        return Response.json(
          results.results || []
        );
      }

      if (
        path === "/api/events" &&
        request.method === "POST"
      ) {

        const body =
          await request.json();

        await env.DB
          .prepare(`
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
            (1, ?, ?, ?, ?)
          `)
          .bind(
            body.title,
            body.description,
            body.start_time,
            body.end_time
          )
          .run();

        return Response.json({
          success: true
        });
      }

      // MESSAGES

      if (
        path === "/api/messages" &&
        request.method === "GET"
      ) {

        const results =
          await env.DB
            .prepare(`
              SELECT *
              FROM messages
              ORDER BY created_at DESC
            `)
            .all();

        return Response.json(
          results.results || []
        );
      }

      if (
        path === "/api/messages" &&
        request.method === "POST"
      ) {

        const body =
          await request.json();

        await env.DB
          .prepare(`
            INSERT INTO
            messages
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
          `)
          .bind(
            body.message
          )
          .run();

        return Response.json({
          success:true
        });
      }

      // QUESTIONS

      if (
        path === "/api/questions" &&
        request.method === "GET"
      ) {

        const results =
          await env.DB
            .prepare(`
              SELECT *
              FROM questions
              ORDER BY created_at DESC
            `)
            .all();

        return Response.json(
          results.results || []
        );
      }

      if (
        path === "/api/questions" &&
        request.method === "POST"
      ) {

        const body =
          await request.json();

        await env.DB
          .prepare(`
            INSERT INTO
            questions
            (
              creator_id,
              question_text
            )
            VALUES
            (
              1,
              ?
            )
          `)
          .bind(
            body.question
          )
          .run();

        return Response.json({
          success:true
        });
      }

      // MEMORIES

      if (
        path === "/api/memories" &&
        request.method === "GET"
      ) {

        const results =
          await env.DB
            .prepare(`
              SELECT *
              FROM memories
              ORDER BY created_at DESC
            `)
            .all();

        return Response.json(
          results.results || []
        );
      }

      // ADVENTURES

      if (
        path === "/api/adventures" &&
        request.method === "GET"
      ) {

        const results =
          await env.DB
            .prepare(`
              SELECT *
              FROM bucket_list
            `)
            .all();

        return Response.json(
          results.results || []
        );
      }

      // GIFTS

      if (
        path === "/api/gifts" &&
        request.method === "GET"
      ) {

        const results =
          await env.DB
            .prepare(`
              SELECT *
              FROM gift_ideas
            `)
            .all();

        return Response.json(
          results.results || []
        );
      }

      // SETTINGS

      if (
        path === "/api/settings"
      ) {

        return Response.json({

          darkMode:true,

          notifications:true

        });
      }

      // DASHBOARD

      if (
        path === "/api/dashboard"
      ) {

        const users =
          await env.DB
            .prepare(
              `SELECT COUNT(*) as total FROM users`
            )
            .first();

        return Response.json({
          users
        });
      }

      return Response.json({
        success:false,
        message:"Not Found"
      }, { status:404 });

    } catch(error) {

      return Response.json({

        success:false,

        error:error.message

      }, { status:500 });

    }

  }
};
