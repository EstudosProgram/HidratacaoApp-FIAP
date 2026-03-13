import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Animated,
} from 'react-native';

const META_DIARIA = 8;

export default function HidratacaoApp() {
  const [copos, setCopos] = useState(0);
  const [meta, setMeta] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    if (copos >= META_DIARIA) {
      setMeta(true);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }).start();
    } else {
      setMeta(false);
      fadeAnim.setValue(0);
    }
  }, [copos]);

  const adicionarCopo = () => {
    if (copos < META_DIARIA) setCopos(prev => prev + 1);
  };

  const resetar = () => {
    setCopos(0);
    setMeta(false);
    fadeAnim.setValue(0);
  };

  const renderEmojis = () => {
    return Array.from({ length: copos }, (_, i) => (
      <Text key={i} style={styles.emoji}>🥤</Text>
    ));
  };

  return (
    <View style={[styles.container, meta && styles.containerMeta]}>
      <Text style={styles.titulo}>💧 Hidratação Diária</Text>
      <Text style={styles.subtitulo}>
        {copos} / {META_DIARIA} copos
      </Text>

      {/* Barra de progresso */}
      <View style={styles.barraFundo}>
        <View
          style={[
            styles.barraProgresso,
            { width: `${(copos / META_DIARIA) * 100}%` },
            meta && styles.barraProgressoMeta,
          ]}
        />
      </View>

      {/* Emojis de copos */}
      <ScrollView contentContainerStyle={styles.emojisContainer}>
        {renderEmojis()}
      </ScrollView>

      {/* Mensagem de meta */}
      {meta && (
        <Animated.View style={[styles.mensagemMeta, { opacity: fadeAnim }]}>
          <Text style={styles.textoMeta}>🏆 Meta do dia atingida!</Text>
          <Text style={styles.subTextoMeta}>Você está bem hidratado(a)!</Text>
        </Animated.View>
      )}

      {/* Botões */}
      <View style={styles.botoesContainer}>
        <TouchableOpacity
          style={[styles.botao, styles.botaoAdicionar, meta && styles.botaoDesativado]}
          onPress={adicionarCopo}
          disabled={meta}
        >
          <Text style={styles.textoBotao}>+ Adicionar Copo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.botao, styles.botaoResetar]}
          onPress={resetar}
        >
          <Text style={styles.textoBotao}>🔄 Resetar</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.rodape}>
        {copos === 0
          ? 'Beba água para começar! 💪'
          : copos < 4
          ? 'Continue bebendo água! 🌊'
          : copos < META_DIARIA
          ? 'Quase lá! Você consegue! ⚡'
          : 'Parabéns! Missão cumprida! 🎉'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1117',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  containerMeta: {
    backgroundColor: '#0a2a1a', // fundo verde escuro ao atingir a meta
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#58a6ff',
    marginBottom: 8,
    letterSpacing: 1,
  },
  subtitulo: {
    fontSize: 52,
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: 20,
  },
  barraFundo: {
    width: '100%',
    height: 14,
    backgroundColor: '#21262d',
    borderRadius: 10,
    marginBottom: 24,
    overflow: 'hidden',
  },
  barraProgresso: {
    height: '100%',
    backgroundColor: '#58a6ff',
    borderRadius: 10,
  },
  barraProgressoMeta: {
    backgroundColor: '#3fb950',
  },
  emojisContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    minHeight: 80,
    marginBottom: 20,
  },
  emoji: {
    fontSize: 36,
    margin: 4,
  },
  mensagemMeta: {
    backgroundColor: '#1a4731',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#3fb950',
    width: '100%',
  },
  textoMeta: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#3fb950',
  },
  subTextoMeta: {
    fontSize: 14,
    color: '#7ee787',
    marginTop: 4,
  },
  botoesContainer: {
    width: '100%',
    gap: 12,
    marginBottom: 24,
  },
  botao: {
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  botaoAdicionar: {
    backgroundColor: '#1f6feb',
  },
  botaoDesativado: {
    backgroundColor: '#30363d',
  },
  botaoResetar: {
    backgroundColor: '#da3633',
  },
  textoBotao: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  rodape: {
    color: '#8b949e',
    fontSize: 14,
    textAlign: 'center',
  },
});