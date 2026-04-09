#version 330 core
out vec4 outColor;
  
in vec3 Color;
in vec2 TexCoord;

uniform sampler2D ourTexture;

void main()
{
    // 1. PRIMERO: Declaramos la variable y extraemos la información de la textura
    vec4 texColor = texture(ourTexture, TexCoord);

    // 2. SEGUNDO: Revisamos el canal alfa. Si es transparente, descartamos el píxel
    if(texColor.a < 0.1)
        discard;

    // 3. TERCERO: Si el píxel sobrevivió al descarte, lo pintamos asignando su color y su alfa
    outColor = vec4(Color * texColor.rgb, texColor.a);
}