-- Insert a chef
INSERT INTO public.chefs (name, bio, image_url)
VALUES ('Mariana Costa', 'Chef ejecutiva con más de 20 años de experiencia en restaurantes Michelin y apasionada por la enseñanza.', '/images/chef_photo.png')
ON CONFLICT DO NOTHING;

-- Seed initial data
DO $$
DECLARE
    chef_id uuid;
    cat_id int;
    course_id uuid;
    mod_id uuid;
BEGIN
    SELECT id INTO chef_id FROM public.chefs WHERE name = 'Mariana Costa' LIMIT 1;

    -- Insert category
    INSERT INTO public.course_categories (name, slug) 
    VALUES ('Técnicas Base', 'tecnicas-base') 
    ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
    RETURNING id INTO cat_id;

    -- Insert course
    INSERT INTO public.courses (title, description, price, category_id, chef_id, thumbnail_url, is_published)
    VALUES ('Fundamentos de la Cocina Francesa', 'Aprende las bases que definen la gastronomía mundial. Desde cortes clásicos hasta salsas madre, este curso te dará las herramientas para cocinar como un profesional.', 89, cat_id, chef_id, 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200', true)
    ON CONFLICT DO NOTHING
    RETURNING id INTO course_id;

    IF course_id IS NOT NULL THEN
        -- Insert module
        INSERT INTO public.modules (course_id, title, "order")
        VALUES (course_id, 'Módulo 1: Mise en Place', 1)
        RETURNING id INTO mod_id;

        -- Insert lessons
        INSERT INTO public.lessons (module_id, title, description, "order")
        VALUES 
        (mod_id, 'Introducción al curso', 'Bienvenida al curso de cocina francesa.', 1),
        (mod_id, 'Cuchillos y seguridad', 'Aprende a manejar tus herramientas con seguridad.', 2);
    END IF;
END $$;
